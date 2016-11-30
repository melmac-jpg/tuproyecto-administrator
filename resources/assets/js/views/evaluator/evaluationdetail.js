/**
* Class EvaluationDetailView extends of Backbone View
* @author TuProyecto || Desarrolladora : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.EvaluationDetailView = Backbone.View.extend({

        el: '#evaluations-content',
        template: _.template( ($('#evaluation-detail-tpl').html() || '') ),
        events: {
            // 
        },
        parameters: {
            dataFilter: {},  
            tab: 'general'
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            this.evaluationAssignmentList = new app.EvaluationAssignmentList();

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener
            this.listenTo( this.model, 'change', this.render );
            // this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
        * Render View Element
        */
        render: function() {

            var attributes = this.model.toJSON();
            attributes.dataFilter = this.parameters['dataFilter'];
            this.$el.html( this.template(attributes) );

            this.dataFilter = this.parameters.dataFilter;
            this.dataFilter.evaluation = this.model.get('codigo_evaluacion_emprendimiento');

             // Initialize attributes
            this.$wrapperAssignment = this.$('#evaluation-list-assignment');

            // overwrite model id attribute
            if( this.model.changed.codigo_evaluacion_emprendimiento !== undefined ) {
                // Overwrite id attribute of the model
                this.model.idAttribute = 'codigo_evaluacion_emprendimiento';
                this.model.set( {'codigo_evaluacion_emprendimiento': this.model.get('codigo_evaluacion_emprendimiento')}, {'silent':true} );
                // reference to views
                this.referenceViews();
            }
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {
            var _this = this;

            // reload plugins
            if(typeof window.initComponent.select2Trigger == 'function' )
                window.initComponent.select2Trigger(); 

            if( typeof(window.initComponent.datepickerTrigger) == 'function')
                window.initComponent.datepickerTrigger();
        },

        /**
        * reference to views
        */
        referenceViews: function () {

            // instance of assignment evaluation view
            this.evaluationAssignmentListView = new app.EvaluationAssignmentListView({
                el: this.$wrapperAssignment,
                collection: this.evaluationAssignmentList,
                parameters: {
                    evaluation: this.model.get('codigo_evaluacion_emprendimiento'),
                    dataFilter: this.dataFilter
                }
            });

            this.evaluationAssignmentListView.render();
            this.evaluationAssignmentListView.trigger('getdata'); 
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
             window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': true
            });
        }
   });

})(jQuery, this, this.document);
