/**
* Class ProgramParticipantListView extend of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ProgramParticipantListView = Backbone.View.extend({

        tagName: 'ul',
        events: {
            'submit #form-participants-filter': 'onFilterParticipant',
            'click .data-clean': 'onFilterClean',
            'click .data-export': 'onFilterExport'
        },
        parameters: {
            program: '',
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
            this.$wrapPagination = this.$('.wrap-pagination');
            this.$formFilters = this.$('#form-participants-filter');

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

            // initialize reference
            this.$noResults = this.$('.no-results-filter');

             //Init Attributes
            this.$wrapPagination = this.$('.wrap-pagination');
             // set paginations0
            this.$wrapPagination.each(function(index, el) {
                var pagination = new app.Paginator({
                    className: 'right pagination inner-title-section',
                    collection: _this.collection,
                    parameters: {
                        'nameForm': '#form-participants-filter',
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

            dataFilter.program = this.parameters['program'];

            if(replace) {
                this.parameters.dataFilter = dataFilter;
            }else{
                _.extend( this.parameters.dataFilter, dataFilter );
            }
            this.collection.getFirstPage( {reset:true, data:_.clone(this.parameters.dataFilter)} );
            this.pageOld = this.collection.state.currentPage;
        },

        /**
        * on clean filter participants
        */
        onFilterClean: function (e) {

            e.preventDefault();

            this.$formFilters[0].reset();
            var dataFilter = {};
            this.getFirstData(dataFilter, replace = true);
        },

        /**
        * on filter participants
        */
        onFilterParticipant: function (e) {
            e.preventDefault();
            var dataFilter = window.Misc.formToJson( e.target );
            this.getFirstData(dataFilter);
        },

        /**
        * on filter export
        */
        onFilterExport: function (e) {
            e.preventDefault();
            data = window.Misc.formToJson(this.$formFilters);
            data.program = this.parameters['program'];
            
            switch( this.parameters['program'] ){
                case window._tp.getProgram['invitation_entrepreneurs']:
                     window.Misc.redirect( window.Misc.urlFull( Route.route( 'convocatoria.reporte.index', data) ) );
                    break;
                case window._tp.getProgram['award_innova']:
                    window.Misc.redirect( window.Misc.urlFull( Route.route( 'convocatoria.reporteinnova', data) ) );
                    break;
                case window._tp.getProgram['participants_only']:
                    window.Misc.redirect( window.Misc.urlFull( Route.route( 'convocatoria.reporteinnova', data) ) );
                    break;
                // default window._tp.getProgram['invitation_entrepreneurs'] break;
            }
        },

        /**
        * Render view comment by model
        * @param Object ParticipantProgramModel Model instance
        */
        addOne: function (ParticipantProgramModel) {

            var view = new app.ProgramParticipantItemView({
                model: ParticipantProgramModel,
                parameters: {
                    search_phase: this.$('#phase').val(),
                    dataFilter: this.parameters.dataFilter
                }
            });

            this.$el.find('tbody').append( view.render().el );
        },

        /**
        * Render all view participant of the collection
        */
        addAll: function () {

            this.$el.find('tbody').html('');
            this.collection.forEach( this.addOne, this );
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {

            window.Misc.setSpinner( this.$('table') );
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
                'wrap': this.$('table'),
                'direct': false
            });
        }
   });

})(jQuery, this, this.document);





