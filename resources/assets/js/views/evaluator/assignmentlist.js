/**
* Class AssignmentListView extend of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.AssignmentListView = Backbone.View.extend({

    	el: '#evaluations-content',
    	template: _.template( ($('#list-assignment-tpl').html() || '') ),
        tagName: 'ul',
        events: {
            'click .data-filter': 'onFilterAssignment',
            'click .data-clean': 'onFilterClean',
            'change .select-program': 'onProgram'
        },
        parameters: {
            evaluation: '',
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts){ 

            // Extend options parameters
            if( _.isObject(opts.parameters) ){
                _.extend(this.parameters, opts.parameters);
            }

            //Init Attributes
            this.$spinnerPosts = $('<div>').attr('id','spinner-load-posts');
            this.$wrapPagination = this.$('.wrap-pagination');


            // Events Listener
            this.listenTo( this.collection, 'change', this.render );
            this.listenTo( this.collection, 'add', this.addOne );
            this.listenTo( this.collection, 'reset', this.addAll );
            this.listenTo( this.collection, 'request', this.loadSpinner);
            this.listenTo( this.collection, 'sync', this.responseServer);
            this.on('getdata', this.getFirstData);

        },

        /*
        * Render View Element
        */
        render: function(){

            var attributes = {},
            _this = this;
            attributes.dataFilter = this.parameters['dataFilter'];

            this.$el.html( this.template(attributes) );

            this.$formFilters = this.$('#form-list-assignment-filter');

            // initialize reference
            this.$noResults = this.$('.no-results-filter');

             //Init Attributes
            this.$wrapPagination = this.$('.wrap-pagination');

             // set paginations
            this.$wrapPagination.each(function(index, el) {
                var pagination = new app.Paginator({
                    className: 'right pagination inner-title-section',
                    collection: _this.collection,
                    parameters: {
                        'nameForm': '#form-assignment-filter',
                        data: _this.parameters.dataFilter
                    }
                });
                $(el).html( pagination.render().el ); 
            });

            return this;
        },

        /**
        * get reset data
        * @param dataFilter Object
        * @param replace Boolean
        */
        getFirstData: function  (dataFilter, replace) {


            dataFilter || (dataFilter = {});
            replace || (replace = false);

            if(replace) {
                this.parameters.dataFilter = dataFilter;
            }else{
                _.extend( this.parameters.dataFilter, dataFilter );
            }
            this.collection.getFirstPage( {reset:true, data:_.clone(this.parameters.dataFilter)} ); 
            this.pageOld = this.collection.state.currentPage;
        },

        /**
        * on clean filter assignment
        */
        onFilterClean: function (e) {
            e.preventDefault();
            
            this.$formFilters[0].reset();
            this.$formFilters.find('[class*=choice-select]')
                      .select2("val", "");
            var dataFilter = {};
            this.getFirstData(dataFilter, replace = true);   
        },

        /**
        * on filter assignment
        */
        onFilterAssignment: function (e) {
            e.preventDefault();

            var dataFilter = window.Misc.formToJson(this.$formFilters);
            this.getFirstData(dataFilter);
        },

        /**
        * on filter program
        */
        onProgram: function (e) {
            e.preventDefault();
            if($(e.currentTarget).val() != null){
                $.ajax({
                    data:{program: $(e.currentTarget).val() },
                    url: window.Misc.urlFull( Route.route('convocatoria.fase.index')),
                    type: 'get',
                    success: function (data) {
                        $('#phase').html('');
                        $('#phase').append($('<option></option>').text('Seleccione una fase').val(0));
                        //recorremos con el metodo each el objeto
                        $.each(data, function(i) {
                            //Con los parametros que recibimos en nuestro objeto convocatoria creamos las opciones
                            $('#phase').append("<option value=\""+data[i].key+"\">"+data[i].value+"<\/option>");
                        });
                    }
                });
            }    
        },

        /**
        * Render view comment by model
        * @param Object EvaluationAssignmentModel Model instance
        */
        addOne: function (EvaluationAssignmentModel) {

            var view = new app.AssignmentItemView({
                model: EvaluationAssignmentModel,
                parameters: {
                    dataFilter: this.parameters.dataFilter
                }
            });

            this.$el.find('tbody').append( view.render().el );
        },

        /**
        * Render all view assignments of the collection
        */
        addAll: function () {

            this.$el.find('tbody').html('');
            this.collection.forEach( this.addOne, this );
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {

            if( Backbone.Collection.prototype.isPrototypeOf(target) ){
                this.$spinnerPosts.appendTo( this.$el.find('tbody') );
                window.Misc.setSpinner( this.$spinnerPosts );
            }
        },

        /**
        * response of the server
        */
        responseServer: function ( target, resp, opts ) {

            if( target instanceof Backbone.Collection && !target.length ){
                this.$noResults.fadeIn('fast');
            }else {
                this.$noResults.css('display', 'none');
            }

            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false,
                'callback': (function ($elSpinner) {
                    return function () {
                        $elSpinner.remove();
                    };
                })(this.$spinnerPosts)
            });

            window.Misc.removeSpinner({'wrap': this.$el})
        }
   });

})(jQuery, this, this.document);





